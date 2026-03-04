//In inline styling either you can add thestyles inline using jsx
//or assign the style object to a variable and assign it to the 
// style attribute

// const header = {color: 'purple', fontFamily: 'Arial'}
import styles from './inlinecomponent.module.css'
export default function InlineComponent(){
    return(
        <div>
            {/* <h1 style={{color: 'crimson', fontFamily: 'fantasy'}}>Inline Component</h1> */}
            {/* <h1 style={header}>Inline Component</h1> */}
            {/* To external css we import the file and
            add the same as attribute to the tag as className*/}
            <h1 className={styles.header} >Inline Component</h1>
        </div>
    )
}