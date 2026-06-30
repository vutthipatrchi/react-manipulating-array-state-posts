import "./App.css";
import Posts from "./components/Posts";
import { postData } from "./raw-data/post-data";
import { useState } from "react";

function App() {
  // เก็บ like แยกของแต่ละโพสต์ เป็น array ของ { id, like }
  // เริ่มต้นด้วยค่าจริงจาก postData เช่น [{id:1, like:61}, {id:2, like:46}, ...]
  const [likeArray, setLikeArray] = useState(
    postData.map((post) => ({ id: post.id, like: post.likes }))
  )

  // กด Like: วนทุกตัวใน array เจอตัวที่ id ตรงค่อย +1 ตัวอื่นปล่อยเหมือนเดิม
  // ({ ...item, like: ... } = ก๊อปของเดิมแล้วทับเฉพาะ like เพื่อไม่แก้ค่าเก่าโดยตรง)
  const handleLike = (id) => {
    setLikeArray(
      likeArray.map((item) =>
        item.id === id ? { ...item, like: item.like + 1 } : item
      )
    )
  }

  // กด Dislike: เหมือน Like แต่ -1 และเฉพาะตอน like > 0 เพื่อกันค่าติดลบ
  const handleDislike = (id) => {
    setLikeArray(
      likeArray.map((item) =>
        item.id === id && item.like > 0
          ? { ...item, like: item.like - 1 }
          : item
      )
    )
  }

  return (
    <div className="App">
      {/* วาดโพสต์ทีละอัน แล้วหาเลข like ของโพสต์นั้นจาก likeArray ด้วย id */}
      {postData.map((post) => {
        return <Posts key={post.id} title={post.title} content={post.content} like={likeArray.find((item)=> item.id === post.id)?.like} onLike={()=> {handleLike(post.id)}} onDislike={()=> {handleDislike(post.id)}}/>
      })}
    </div>
  );
}

export default App;
