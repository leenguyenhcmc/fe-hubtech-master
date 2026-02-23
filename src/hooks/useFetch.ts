import { unwrapResult } from '@reduxjs/toolkit';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const paginationInit = {
  current: 1,
  next: 2,
  prev: 0,
  take: 10,
  total: 0,
};

interface Props {
  selector: any;
  action: any;
  query?: any;
  initValue?: Array<any>;
  deps?: Array<any>;
}

const useFetch = ({ selector, action, query = {}, initValue = [], deps = [] }: Props) => {
  const dispatch = useDispatch();

  const data: Array<any> = useSelector(selector);
  const [pagination, setPagination] = React.useState(paginationInit);
  const [error, setError] = React.useState(undefined);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (!query) {
          return;
        }

        const actionResult = await dispatch(action(query));
        const { pagination: paginationResult } = unwrapResult(actionResult);

        if (isMounted) {
          setPagination(paginationResult);
        }
      } catch (err: any) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, deps); //eslint-disable-line

  return { isLoading, error, data: [...initValue, ...data], pagination };
};

export default useFetch;
