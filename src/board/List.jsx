import React, {useState, useEffect, use} from "react";
import axios from "axios"; // 서버에서 데이터만 가져올때 사용하는 객체
import {Link, useLocation, useNavigate} from "react-router-dom";
import Button from "bootstrap/js/src/button";

export default function List(props){
  const [list, setList] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // 페이징 처리를 위한 변수들
  const [page, setPage] = useState(1);
  const [end, setEnd] = useState(1);
  const [next, setNext] = useState(false);
  const [prev, setPrev] = useState(false);
  const [pageList, setPageList] = useState([]);
  const [size, setSize] = useState(10);
  const [start, setStart] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [searchOption, setSearchOption] = useState('');
  const [searchString, setSearchString] = useState('');
  const [searchCount, setSearchCount] = useState(0);

  // let end = 1;
  // let next = false;
  // let prev = false;
  // let size = 10;
  // let start = 1;
  // let totalPage = 1;
  // let pageList = [];

  // list 컴포넌트가 생성될때 한번만 호출하도록 하기위해 useEffect 로 감싸준다!
  useEffect(() => {
    axios.get(`/boardrest/list?page=${page}&size=${size}&type=${searchOption}&keyword=${searchString}`)
        .then((res) => {
          console.log("data : ", res.data); // res : 리스폰스엔티티로 들어오는 값
          setList(res.data);
          setEnd(res.data.end);
          setNext(res.data.next);
          setPrev(res.data.prev);
          setSize(res.data.size);
          setStart(res.data.start);
          setTotalPage(res.data.totalPage);
          setPageList(res.data.pageList);
        })
        .catch((e) => {
          console.log("에러! : ", e);
        });
  }, [page, searchCount]);

  const handleClick = (e) => {
    const {name} = e.target;
    if(name == 'prev') {
      setPage(start - 1);
    } else if(name == 'next') {
      setPage(end + 1);
    } else {
      console.log("handle clock : ", name);
      setPage(name);
    }
  }
  const handleChangeSelect = (e) => {
    setSearchOption(e.target.value);
  }

  const handleSearchString = (e) => {
    setSearchString(e.target.value);
  }
  const handleClickSearch = (e) => {

    navigate({
      pathname : location.pathname,
      search : `?page=${page}&size=${size}&type=${searchOption}&keyword=${searchString}`
    });
    setSearchCount(searchCount + 1);
  }


  return (
      <div>
        <div>
          <select value={searchOption} onChange={handleChangeSelect}>
            <option>--------------</option>
            <option value='t'>제목</option>
            <option value='c'>내용</option>
            <option value='w'>작성자</option>
            <option value='tc'>제목 + 내용</option>
            <option value='tcw'>제목 + 내용 + 작성자</option>
          </select>
          <input type="text" value={searchString} onChange={handleSearchString}/>
          <button type="button" onClick={handleClickSearch}>검색</button>
        </div>
        <table className="table table-hover">
          <thead>
            <tr>
              <th>글번호</th>
              <th>제목</th>
              <th>작성자</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(list?.list) && list.list.map((dto) => {
              return <tr onClick={((e) => {
                navigate(`/read?bno=${dto.bno}`);
              })} className="clickpoint">
                <td>{dto.bno}</td>
                <td>{dto.title}</td>
                <td>{dto.writerEmail}</td>
              </tr>
            })}
          </tbody>
          <tfoot>
            <tr>
              {/*<td>{totalPage}</td>*/}
              <td colSpan="3">
                {prev && <button name="prev" onClick={handleClick}>prev</button>}
                {pageList.map(pageNo => {
                  return <button name={pageNo} onClick={handleClick}>{pageNo}</button>
                })}
                {next && <button name="next" onClick={handleClick}>next</button>}
              </td>
            </tr>
          </tfoot>
        </table>
        <button type="button" className="btn btn-primary" onClick={((e) => {
          navigate(`/register`);
        })}>Register</button>
      </div>
  );
}