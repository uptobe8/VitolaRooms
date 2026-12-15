import Image,{type ImageProps} from "next/image"
export default function PagesImage(props:ImageProps){const src=typeof props.src==="string"&&props.src.startsWith("/")?"/VitolaRooms"+props.src:props.src;return <Image {...props} src={src} unoptimized/>}
