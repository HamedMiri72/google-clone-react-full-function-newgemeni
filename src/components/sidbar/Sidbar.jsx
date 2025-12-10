import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/Context";

const Sidbar = () => {
  const [extended, setExtended] = useState(true);
  const { onSent, previousPrompt, setRecentPrompt , newChat} = useContext(AppContext);

  const loadPrompt = async(prompt) => {
    setRecentPrompt(prompt)
    await onSent(prompt);
    
  }

  return (
    <div className="bg-[#f0f4f9] min-h-screen px-3 py-4 inline-flex flex-col justify-between ">
      {/* top */}
      <div>
        <img
          src={assets.menu_icon}
          alt=""
          className="w-5 mb-12"
          onClick={() => setExtended((prev) => !prev)}
        />

        <div onClick={() => newChat()} className="mt-2.5 inline-flex gap-1 items-center px-3.5 py-2.5 bg-[#e6eaf1] rounded-full text-[14px] text-gray-600 cursor-pointer">
          <img src={assets.plus_icon} alt="" className="w-5" />
          {extended ? <p>New Chat</p> : null}
        </div>

        {extended && (
          <div className="flex flex-col">
            <p className="mt-[30px] mb-5">Recent</p>
            {previousPrompt.map((item, index) => (
              <div onClick={() => loadPrompt(item)} className="flex gap-2.5 items-start p-2.5 pr-10 rounded-full cursor-pointer hover:bg-[#e6eaf1]">
                <img src={assets.message_icon} alt="" className="w-5" />
                <p>{item.slice(0, 18)} ...</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* bottom */}
      <div className="inline-flex flex-col">
        <div className="inline-flex  gap-2.5 items-center p-2.5 pr-10 rounded-full cursor-pointer hover:bg-[#e6eaf1]">
          <img src={assets.question_icon} alt="" className="w-5" />
          {extended && <p>Help</p>}
        </div>

        <div className="inline-flex gap-2.5 items-center p-2.5 pr-10 rounded-full cursor-pointer hover:bg-[#e6eaf1]">
          <img src={assets.history_icon} alt="" className="w-5" />
          {extended && <p>Activity</p>}
        </div>

        <div className="inline-flex gap-2.5 items-center pr-10 p-2.5 rounded-full cursor-pointer hover:bg-[#e6eaf1]">
          <img src={assets.setting_icon} alt="" className="w-5" />
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidbar;
