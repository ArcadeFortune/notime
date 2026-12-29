// "use client";

// import Dialog, { DialogActions } from "@/components/dialog";
// import { BaseButton } from "@/components/base/base-button";
// import { useActionState, useEffect, useRef, useState } from "react";
// import { createTask } from "@/api/actions/tasks";
// import { ServerActionFormState } from "@/types/actions";

// interface NewTaskProps {
//   channels: { id: string; name: string }[];
//   currentChannelIdx?: number;
// }
// const initialFormState: ServerActionFormState = {
//   message: "",
//   submissionId: 0,
//   success: false,
// };

// export default function NewTask(props: NewTaskProps) {
//   const NEW_CHANNEL = "__new__";
//   const DEFAULT_CHANNEL = props.channels[props.currentChannelIdx ?? 0]?.id ?? NEW_CHANNEL;
//   const [state, formAction, loading] = useActionState(createTask, initialFormState);
//   const [channelId, setChannelId] = useState(DEFAULT_CHANNEL);
//   const [type, setType] = useState("");
//   const dialogRef = useRef<DialogActions>(null);

//   useEffect(() => {
//     setType("");
//     setChannelId(DEFAULT_CHANNEL);
//     dialogRef.current?.close();
//   }, [state.submissionId, DEFAULT_CHANNEL]);

//   return (
//     <Dialog ref={dialogRef} trigger={<BaseButton variant="primary">New NotiTask</BaseButton>}>
//       <form action={formAction}>
//         <h2 className="text-2xl">Create new NotiTask</h2>
//         <div>
//           <label>
//             <div>Select channels</div>
//             <select name="channel" value={channelId} onChange={(e) => setChannelId(e.target.value)} required>
//               <option value={NEW_CHANNEL}>&lt;New Channel&gt;</option>
//               {props.channels.map((c, i) => (
//                 <option key={i} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </label>
//         </div>

//         {channelId === NEW_CHANNEL && (
//           <div>
//             <label>
//               <div>New Channel Name</div>
//               <input type="text" name="channel-name" required />
//             </label>
//           </div>
//         )}

//         <div>
//           <label>
//             <div>Task Type</div>
//             <select name="type" defaultValue={type} onChange={(e) => setType(e.target.value)} required>
//               <option value="" disabled>
//                 Chose Type
//               </option>
//               <option value="url">Website availability</option>
//             </select>
//           </label>
//         </div>
//         {type === "url" && (
//           <>
//             <div>
//               <label>
//                 <div>Website URL</div>
//                 <input type="url" name="url" required />
//                 <p>Once this URL exists, you&apos;ll get ga notification.</p>
//               </label>
//             </div>
//           </>
//         )}
//         <BaseButton type="submit">
//           {loading && "loading"}
//           Submit
//         </BaseButton>
//       </form>
//     </Dialog>
//   );
// }
