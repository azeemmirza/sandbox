import 'react';
import { useState, useEffect, useLayoutEffect } from 'react';

export function ComponentA(){
    const [count, setCount] = useState(0);

    useEffect(()=> {
        console.log('component initialized');

        return () => {
            console.log('component unmounted');
        }
    },[]);

    useEffect(()=> {
        console.log('component re-rendred');
    });

    useEffect(()=> {
        console.log('re-rendered for specific state');
    },[count]);

    useLayoutEffect(()=> {
        console.log('use Layout effect');
    });


    return (<div>
        ComponentA

        <button onClick={() => setCount(count + 1)}>
            Click
        </button>

        <div>
            {count}
        </div>
    </div>);
}
