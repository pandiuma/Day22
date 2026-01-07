import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../redux/actions";

const Users = () => {
    const users = useSelector(state => state.users.users);
    const dispatch = useDispatch();

    const addNewUser = () => {
        dispatch(
            addUser({
                id: Date.now(),
                name: "Uma",
                email: "uma@gmail.com",
            })
        );
    };

    return (
        <div>
            <h2>Users</h2>
            <button onClick={addNewUser}>Add User</button>

            <ul>
                {users.map(user => (
                    <li key={user.id}>{user.name} – {user.email}</li>
                ))}
            </ul>
        </div>
    );
};

export default Users;