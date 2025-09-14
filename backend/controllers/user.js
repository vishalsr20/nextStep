const User = require("../model/user")
const { GoogleGenerativeAI } = require("@google/generative-ai");
const bcrypt = require("bcrypt")

const Roadmap = require("../model/userRoadmap")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const { OpenAI} = require("openai")
const { model } = require("mongoose")
const TodoSchema = require("../model/todo")
module.exports.signUp =async  (req, res) => {
    const {name , email, password} = req.body
    console.log(req.body)
    try{
        const useremail =await  User.findOne({email});
        if(useremail){
            return res.status(400).json({
                message:"Email already exist",
                success:false
            })
        }

        const hashpassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name,email,password:hashpassword
        })

        const token = jwt.sign({userId:user._id,email:user.email},process.env.JWT_SECRET,{
            expiresIn:'1hr',
        });

       
        return res.status(200).json({
            message:"User created successfully",
            success:true
        })

    }catch(error){
        console.log("Error while sign up",error.message)
        return res.status(500).json({
            message:"Error while signup",
            success: false,
        })
    }

}


module.exports.signIn = async (req, res) => {
    const {email, password} = req.body
    console.log("Logged in",req.body)
    try{
        const existingUser = await User.findOne({email})
        if(!existingUser){
            return res.status(400).json({
                message:"User doesnt exist",
                success:false
            })
        }

        let isPassword = bcrypt.compare(password,existingUser.password)
        if(!isPassword){
            return res.status(400).json({
                message:"Password is incorrect",
                success:false
            })
        }

        const token = jwt.sign({userId:existingUser._id,email:existingUser.email},
            process.env.JWT_SECRET,{
                expiresIn:'1hr'
            }
        )

        delete existingUser.password;
        return res.status(200).json({
            message:"User logged in successfully",
            success:true,
            email
        })   
    } catch(error){
        console.log("Error while logged in", error.message)
        return res.status(500).json({
            message:"Error while logged In",
            success:false
        })
    }
}



const axios = require('axios');


module.exports.generateRoadmap = async (req, res) => {
    const { email, skill, experience, time, goal } = req.body;

    if (!email || !skill || !experience || !time || !goal) {
        return res.status(400).json({
            message: "All fields are required",
            success: false,
        });
    }

    try {
        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `Create a ${time}-day roadmap for someone with ${experience} experience to master ${skill} and achieve the goal: ${goal}. Provide data in phases.`;
        
        const result = await model.generateContent(prompt);
        const roadmapText = result.response.text();

    
        const checklist = roadmapText.split("\n").map((task, index) => ({
            task: task.trim(),
            completed: false,
        }));

        const newRoadmap = new Roadmap({
            email,
            skill,
            experience,
            time,
            goal,
            roadmap: roadmapText,
            checklist,
            badges: [],
        });

        await newRoadmap.save();

        return res.status(200).json({
            message: "Roadmap generated and saved successfully",
            success: true,
            roadmap: roadmapText,
        });
    } catch (error) {
        console.error("Error while generating roadmap:", error.message);
        return res.status(500).json({
            message: "Error while generating roadmap",
            success: false,
            error: error.message,
        });
    }
}


module.exports.getRoadmap = async (req , res) => {
    const {email} = req.body

    if(!email){
        return res.status(400).json({
            message:"Email is required",
            success:false
        })
    }

    try{

        const roadmap = await Roadmap.findOne({email});
        if(!roadmap){
            return res.status(404).json({
                message:"No roadmap found for this email",
                success:false
            })
        }

        return res.status(200).json({
            message:"Roadmap data is retrived",
            success:true,
            roadmap
        })

    }catch(error){
        console.error("Error while retrieving roadmap:", error.message);
        return res.status(500).json({
            message: "Error while retrieving roadmap",
            success: false,
            error: error.message,
        });
    }
}

module.exports.updateChecklist = async (req, res) => {
    const { email, itemId, isChecked } = req.body;
  
    // Ensure all required fields are provided and isChecked is a boolean
    if (!email || !itemId || typeof isChecked !== 'boolean') {
      return res.status(400).json({
        message: "Email, itemId, and isChecked are required",
        success: false,
      });
    }
  
    try {
      // Find the roadmap by email
      const roadmap = await Roadmap.findOne({ email });
  
      if (!roadmap) {
        return res.status(404).json({
          message: "No roadmap found for this email",
          success: false,
        });
      }
  
      // Find the index of the checklist item to update
      const checklistItemIndex = roadmap.checklist.findIndex(
        (item) => item._id.toString() === itemId.toString()
      );
  
      if (checklistItemIndex === -1) {
        return res.status(404).json({
          message: "Checklist item not found",
          success: false,
        });
      }
  
      // Update the completed status of the checklist item
      roadmap.checklist[checklistItemIndex].completed = isChecked;
      await roadmap.save();
  
      return res.status(200).json({
        message: "Checklist updated successfully",
        success: true,
      });
    } catch (error) {
      console.error("Error updating checklist:", error.message);
      return res.status(500).json({
        message: "Error while updating checklist",
        success: false,
        error: error.message,
      });
    }
  };

  
module.exports.createTodos = async (req, res) => {
    const {email , todo} = req.body;
    console.log("Values of todos",email,todo)
    try{
        if(!email || !todo){
            return res.status(400).json({
                message:"Email is required",
                success:false,
            })
        }

        const user = await TodoSchema.findOne({
            email
        })
        if(user){
            user.todos.push(todo)
            await user.save()
            return res.status(200).json({
                message:"Todo  crested successfully",
                success:true
            })
        }else{
            const newUser = await TodoSchema.create({
                email,
                todos:[todo]
            })
            await newUser.save()
            return res.status(200).json({
                message:"your todo created successfully",
                success:true
            })
        }
        
  


    }catch(error){
        console.log("Error in getting todo",error.message)
        return res.status(500).json({
            message:"Internal server error",
            success:false
        })
    }
}

module.exports.getTodos = async (req, res) => {
    const {email} = req.query;

    try{
        if(!email){
            return res.status(400).json({
                message:"Email is required",
                success:false
            })
        }
        const user = await TodoSchema.findOne({email})

        if(!user){
            return res.status(404).json({
                message:"No todos is found in this email",
                success:false
            })
        }
        console.log("Fetching the todo",user.todos)
        return res.status(200).json({
            message:"fetching todos",
            success:true,
            todos:user.todos
        })
        

    }catch(error){
        console.log("Error while  getting todos",error.message);
        return res.status(400).json({
            message:"Error in getting todos",
            success:false
        })
    }
}

module.exports.deleteTodos = async (req , res) => {
    const {email,todoId} = req.query;
    try{
        console.log("todoId",todoId)
        if(!todoId){
            return res.status(400).json({
                message:"please verify email",
                success:false
            })
        }else if(!email){
            return res.status(400).json({
                message:"Verify email",
                success:false
            })
        }
        const deletedTodo = await TodoSchema.findByIdAndDelete(todoId);

        if (!deletedTodo) {
            return res.status(404).json({
              message: "Todo not found",
              success: false,
            });
          }
        return res.status(200).json({
            message:"Todo are deleted successfully",
            success:true
        })

    }catch(error){
        console.log("Error while deleting",error)
        return res.status(500).json({
            message:"Internal server error",
            success:false
        })
    }
}


module.exports.deleteRoadmap = async (req , res) => {
    const { roadmapId,checklistId} = req.body

    try{
        if(!roadmapId){
            return res.status(500).json({
                message:"roadmap doesnt exist",
                success:false
            })
        }
        if(!checklistId){
            return res.status(500).json({
                message:"issue in email",
                success:false
            })
        }

        Roadmap.deleteOne({checklistId})
        Roadmap.deleteOne({roadmapId})

        return res.status(200).json({
            message:"Roadmap deleted createdfully ",
            success:true
        })

    }catch(error){
        console.log("Error while deleting roadmap",error.message)
        return res.status(400).json({
            message:"Error while deleting  roadmap",
            success:false
        })
    }
}