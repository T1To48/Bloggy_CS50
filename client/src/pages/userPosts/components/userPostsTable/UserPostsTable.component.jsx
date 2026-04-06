import { useNavigate } from "react-router";
import {
  StyledTable,
  StyledTitleWrapper,
  StyledTextWrapper,
} from "./userPostsTable.styles";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

const UserPostsTable = ({ userPostsArr, managePost }) => {
  const navigate = useNavigate();
  if (userPostsArr)
    return (
      <StyledTable>
        <thead>
          <tr>
            <th> Post No.</th>
            <th> Title</th>
            <th> Text Intro</th>
            <th> Date</th>
            <th> Manage</th>
          </tr>
        </thead>
        <tbody>
          {
            // isSuccess &&
            userPostsArr.map((post, indx) => {
              const { id, title, text, created_at } = post;
              indx++;
              return (
                <tr key={id} onClick={() => navigate("/post/" + id)}>
                  <td>{indx}</td>
                  <td>
                    <StyledTitleWrapper>{title}</StyledTitleWrapper>
                  </td>
                  <td>
                    <StyledTextWrapper>{text}</StyledTextWrapper>
                  </td>
                  <td>{created_at.slice(0, 10)}</td>
                  <td>
                    <div>
                      <div>
                        <PencilSquareIcon
                          onClick={(e) => managePost(e, post, "EDIT")}
                        />
                      </div>
                      <div>
                        <TrashIcon
                          onClick={(e) => {
                            managePost(e, post, "DELETE");
                          }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })
          }
        </tbody>
      </StyledTable>
    );
};

export default UserPostsTable;
