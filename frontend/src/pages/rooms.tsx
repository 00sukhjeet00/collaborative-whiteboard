import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/apiCall";
import { API_ENDPOINTS } from "../utils/endpoints";
import type { Room } from "../utils/types";

export default function Rooms() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const fetchRooms = async () => {
    const { data } = await API.get(API_ENDPOINTS.GET_ROOMS);
    setRooms(data);
  };

  const createRoom = async () => {
    const { data } = await API.post(API_ENDPOINTS.CREATE_ROOM, { name });
    navigate(`/room/${data._id}`);
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div className="rooms">
      <h2>Available Rooms</h2>
      <div>
        <input
          placeholder="New Room"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={createRoom}>Create</button>
      </div>
      <div className="room-list">
        {rooms.map((r) => (
          <div className="room" key={r._id}>
            <div className="room-list-header">
              <strong>{r.name}</strong>
              <button type="button" onClick={() => navigate(`/room/${r._id}`)}>
                Join
              </button>
            </div>
            <div className="room-list-body">
              <p>Created by: {r.createdBy}</p>
              <p>Participants: {r.participants.length}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
