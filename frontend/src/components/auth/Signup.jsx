import React from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { RadioGroup } from '../ui/radio-group'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { USER_API_END_POINT } from '@/utils/constant'

const Signup = () => {
    const [input, setinput] = useState({
        fullname: "",
        email: "",
        PhoneNumber: "",
        password: "",
        role: "",
        file: ""

    });
    const navigate=useNavigate();
    const changeEventHandler = (e) => {
        setinput({ ...input, [e.target.name]: e.target.value });
    }
    const changeFileHandler = (e) => {
        setinput({ ...input, file: e.target.files?.[0] });
    }
    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.PhoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData,{
                headers: {
                    "Content-Type": "multipart/form-data"
                }, withCrendentials: true,
            });
            if(res.data.success){
                navigate("/Login")
                toast.success(res.data.message);
            }


        }

        catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
    return (

        <div>
            <Navbar />

            <div className='flex item center justify-center max-w-&xl mx-auto'>
                <form onSubmit={submitHandler} className='w-1/2 border border gray-200 rounded-md p-4 my-10'>
                    <h1 classname='font-bold text-xl mb-5'>Login</h1>
                    <div className='my-2'>
                        <Label>Full Name</Label>
                        <Input type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="example"
                        />
                    </div>

                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input type="text"
                            value={input.fullname}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="example@gmail.com"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>PhoneNo.</Label>
                        <Input type="text"
                            value={input.PhoneNumber}
                            name="PhoneNumber"
                            onChange={changeEventHandler}
                            placeholder="0000000000"
                        />
                    </div>

                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder=" "
                        />
                    </div>
                    <div classname='flex items-center justify-between'>

                        <RadioGroup className="flex items-center gap-4 my-5">
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    cheacked={input.role === 'student'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer">
                                </Input>
                                <Label htmlFor="r1">Student</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    cheacked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer">
                                </Input>
                                <Label htmlFor="r2">Recuiter</Label>
                            </div>


                        </RadioGroup>
                        <div className="flex items-center gap-2">
                            <Label>Profile</Label>
                            <input
                                accept='image/*'
                                type="file"
                                onChange={changeFileHandler}
                                classname="cursor-pointer"
                            />
                        </div>




                    </div>
                    <Button type="submit" className="w-full my-4">Login</Button>
                    <span classname="text-small">Already have an account? <Link to="/Login" className="text-blue-600">Login</Link></span>
                </form>
            </div>
        </div>
    )
}

export default Signup