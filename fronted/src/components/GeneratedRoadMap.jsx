import { useEffect, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { ImCheckboxChecked } from "react-icons/im";
import { Deleteroadmap, GetRoadMapRoutes, UpdateChecklistRoute } from "../../utils/API";
import { toast } from "react-toastify";

const GeneratedRoadMap = () => {
  const [roadmap, setRoadmap] = useState("");
  const [checklist, setChecklist] = useState([]);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState("");
  const [roadmapId, setRoadmapId] = useState(null);
  const [checklistId, setchecklistId] = useState(null)

  // Get email from local storage on component mount
  useEffect(() => {
    const storedData = localStorage.getItem("nextStep");
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        setEmail(parsedData.email || "");
      } catch (err) {
        console.error("Error parsing localStorage data:", err);
        setError("Error retrieving user information. Please log in again.");
      }
    } else {
      setError("No email found. Please log in.");
    }
  }, []);

  // Fetch the roadmap and checklist when email is available
  useEffect(() => {
    const fetchRoadmapAndChecklist = async () => {
      if (!email) return;

      try {
        const response = await axios.post(GetRoadMapRoutes, { email });
        console.log("Fetched roadmap and checklist:", response.data);

        const roadmapData = response.data?.roadmap?.roadmap;
        const roadmapIdentifier = response.data?.roadmap?._id;

        setRoadmap(typeof roadmapData === "string" ? roadmapData : "No valid roadmap data available.");
        setRoadmapId(roadmapIdentifier);

        const checklistData = response.data?.roadmap?.checklist || [];
        const checkListId = response.data?.roadmap?._id;
        setChecklist(checkListId)
        setChecklist(
          checklistData.map((item) => ({
            ...item,
            isChecked: item.completed || false,
            _id: item._id || item.id,
          }))
        );
      } catch (err) {
        console.error("Error fetching roadmap and checklist:", err.message);
        setError("Failed to fetch roadmap and checklist. Please try again later.");
      }
    };

    fetchRoadmapAndChecklist();
  }, [email]);

  // Handle checkbox change and update state
  const handleCheckboxChange = async (index, itemId, isChecked) => {
    const updatedChecklist = checklist.map((item, i) =>
      i === index ? { ...item, isChecked: !isChecked } : item
    );
    setChecklist(updatedChecklist);

    try {
      await axios.delete(UpdateChecklistRoute, {
        email,
        itemId,
        isChecked: !isChecked,
      });
    } catch (error) {
      console.error("Error updating checklist item:", error);
      // Revert the change in case of error
      setchecklistId(checklistId);
    }
  };

  // Handle delete roadmap
  const deleteRoadmapHandler = async (e) => {
    e.preventDefault();

    if (!roadmapId) {
      console.error("No roadmap ID available for deletion.");
      setError("Unable to delete roadmap. Please refresh the page.");
      return;
    }

    if(!checklistId){
      console.error("No checklist ID available for the deletion")
      setError("Unable to delete roadmap. Please refresh the page")
    }

    try {
      const {data} =  await axios.post(Deleteroadmap, { roadmapId, checklistId});

      if(data.success === false){
        toast.error("Detailed are wrong")
      }else if(data.success === true){
        setRoadmap("");
        setChecklist("");
        toast.success("Roadmap and check list are deleted")
      }
      
      
    } catch (err) {
      console.error("Error deleting roadmap:", err);
      setError("Failed to delete roadmap. Please try again later.");
    }
  };

  return (
    <div className="container mx-auto p-5 mt-5">
      <div className="flex text-4xl justify-evenly">
        <h1 className="text-amber-200 text-4xl font-serif hover:text-amber-300 transition-all duration-200 ease-in-out text-center">
          Generated Roadmap
        </h1>
        <button
          onClick={deleteRoadmapHandler}
          className="text-xl bg-red-500 font-serif rounded-md text-gray-700 px-2 hover:bg-red-600 transition-all duration-100 ease-in-out"
        >
          Delete Roadmap
        </button>
      </div>
      <div className="flex justify-center items-start gap-8">
        <div className="w-[70%] shadow-amber-300 shadow-lg h-screen overflow-y-auto border leading-6 text-gray-400 font-sans p-4 rounded-md">
          <h2 className="text-xl font-bold mb-4">Roadmap Details</h2>
          {roadmap ? <ReactMarkdown>{roadmap}</ReactMarkdown> : <p>Loading roadmap...</p>}
        </div>
        <div className="w-[30%] shadow-amber-300 shadow-lg h-screen mb-10 overflow-y-auto border leading-6 text-gray-400 font-sans p-4 rounded-md">
          <h2 className="text-xl font-bold mb-4">Checklist</h2>
          {checklist.length > 0 ? (
            <ul className="list-disc pl-5 space-y-3">
              {checklist.map((item, index) => (
                <li key={item._id || index} className="flex items-start gap-2">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={item.isChecked}
                      onChange={() => handleCheckboxChange(index, item._id, item.isChecked)}
                      className="appearance-none h-6 w-6 border border-gray-300 rounded bg-green-800 checked:bg-blue-500 focus:outline-none"
                    />
                    {item.isChecked && (
                      <ImCheckboxChecked className="absolute inset-0 m-auto h-6 w-6 text-xl text-green-400 pointer-events-none mb-[6px]" />
                    )}
                  </div>
                  <ReactMarkdown>{item.task.trim()}</ReactMarkdown>
                </li>
              ))}
            </ul>
          ) : (
            <p>No checklist available.</p>
          )}
        </div>
      </div>
      {error && <p style={{ color: "red" }} className="mt-4 text-center">{error}</p>}
    </div>
  );
};

export default GeneratedRoadMap;
