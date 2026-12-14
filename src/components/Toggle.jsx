// import Switch from "react-switch";

// export default function Toggle({ checked, onChange }) {
//   return <Switch checked={checked} onChange={onChange} />;
// }
import ReactSwitch from "react-switch";

const Switch = ReactSwitch.default || ReactSwitch;

export default function Toggle({ checked, onChange }) {
  return (
    <Switch
      checked={checked}
      onChange={onChange}
      checkedIcon={false} // removes the icon when ON
      uncheckedIcon={false} // removes the icon when OFF
      onColor="#c7201f" // color when ON
      offColor="#c7ccd8" // color when OFF
      height={20}
      width={36}
      handleDiameter={16}
    />
  );
}