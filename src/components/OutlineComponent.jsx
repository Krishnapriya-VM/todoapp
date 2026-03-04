
//external css styling
// import '../css/style.css'
// export default function OutlineComponent(){
//     return(
//         <div>
//             <h1 className='outline-header'>This is an Outline Component</h1>
//         </div>
//     )
// }

import styles from './outlinecomponent.module.css'
export default function OutlineComponent(){
    return(
        <div>
            <h1 className={styles.header} >This is an Outline Component</h1>
        </div>
    )
}