'use client'
import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { useAppDispatch } from '@/app/hooks'
import Image from "next/image";
// import Logo from '../../../assets/logo.svg'
import FormRow from '../../../components/FormRow'
import { Button } from '@/components/ui/button';
import { ToastContainer, toast  } from 'react-toastify';
// @ts-ignore
import 'react-toastify/dist/ReactToastify.css';
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, registerUser, setUser } from '@/features/user/userSlice'
// Adjust path accordingly
import { RootState } from '../../../utils/types'
import { useRouter } from 'next/navigation'
type btnSize = 'default' | 'lg' | 'sm';

type SubmitButtonProps = {
  className?: string;
  text?: string;
  size?: btnSize;
};

const initialState = {
    name:'',
    email:'',
    password:'',
    isMember:true
}

function Register() {
    const { user: clerkUser } = useUser();   // rename to avoid collision
    const dispatch = useAppDispatch();
    const router = useRouter()
    const [values, setValues] = useState(initialState);
    const { user: reduxUser, isLoading } = useSelector((store: RootState) => store.user);

    // const dispatch = useDispatch()
    // const { userId } = await auth();
    // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const name = e.target.name;
    //     const value = e.target.value;
    //     // setValues({...values, [name]: value});    
    // }; 

    // Sync Clerk user → Redux
    useEffect(() => {
        if (clerkUser) {
            dispatch(setUser({
            id: clerkUser.id,
            email: clerkUser.primaryEmailAddress?.emailAddress,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName
        }));
        }
    }, [clerkUser, dispatch]);

    // If the user is admin, we want to display the dashboard link. If not then we will not do that.
    // const isAdmin = userId === process.env.ADMIN_USER_ID;
    // We will only have one letter, basically there because we are are not affecting the state value
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
         const name = e.target.name;
         const value = e.target.value;
         console.log(`${name}:${value}`)
         // Dynamically, we want to use one of these properties
         setValues({...values, [name]: value}); 
    }
    // We want to get all of the state values, we wanted to structure them from the values
    // const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const {name, email, password, isMember} = values
        // If all the values are missing, then we will say,
        // please fill out all of the fields
        // If there is no email or if no password
        // What we will notice, if we try to submit
        if(!email || !password || (isMember && !name)) {
            toast.error('Please fill out all fields')
             return 
        }
        //  if(isMember) {
        //     dispatch(loginUser({email:email, password: password}))
        //     return 
        // }
        if(isMember) {
            dispatch(loginUser({name: '', email, password}))
            return
        } else {
             // dispatch(registerUser({name, email, password}))
            dispatch(registerUser({name, email, password}))
        }     
    }

    // if it is false, then it is going to be true
    const toggleMember = () => {
        setValues({...values, isMember: !values.isMember});
    }

    useEffect(() => {
        // We are going to be listening for changes
        // We pass in the user. Everytime this user value will change, we will invoke this useEffect
        // If the user is there, if is not null, we will use setTimeout
        if(reduxUser) {
            setTimeout(() => {
                // We want to navigate back to the dashboard, which is our homepage
                router.push('/')
            }, 2000)
        }
    },[reduxUser, router])

    return (
        <div className="bg-white/50 p-8 rounded-lg shadow-lg">
            <div className="flex justify-center mb-6">
               
            </div>
           {/* <h3 className="text-center text-2xl font-bold mb-6">{isLoading ? 'Register' : 'Login'} </h3> */}
            {/* <h3>{values.isMember ? 'Login' : 'Register'}</h3> */}
            
            <form className="space-y-4" onSubmit={onSubmit}>
               <h2 className="text-center text-2xl font-bold mb-6">{values.isMember ? 'Login' : 'Register'}</h2>
                 {!values.isMember && (<FormRow
                    type="text"
                    name="name"
                    value={values.name}
                    handleChange={handleChange}
                    labelText="Name"
                />
            )} 

                <FormRow
                    type="email"
                    name="email"
                    value={values.email}
                    handleChange={handleChange}
                    labelText="Email"
                />
                <FormRow
                    type="password"
                    name="password"
                    value={values.password}
                    handleChange={handleChange}
                    labelText="Password"
                />
                <button type='submit' className="w-full member-btn bg-blue-500 py-2 px-4 rounded-md" disabled={isLoading}>
                    {isLoading?'loading...':'submit'}
                </button>
                <h3 className="ring-btn w-full flex text-center justify-center gap-x-2">
                {isLoading ? 'Loading...' : values.isMember ? 'Not a member yet?' : 'Already a member?'}
                <button type="button" className="ring-btn text-(--dark-blue-foreground) font-bold" onClick={toggleMember}> 
                    {values.isMember ? ' Register' : ' Login' }
                </button>
                </h3>
            </form>
             <ToastContainer position='top-center'/>
        </div>
    );
}

export default Register