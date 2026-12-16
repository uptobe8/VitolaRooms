import Image,{type ImageProps} from "next/image"
export default function PagesImage(props:ImageProps){const src=typeof props.src==="string"&&props.src.startsWith("/")?"/VitolaRooms/v4"+props.src:props.src;return <Image {...props} src={src} unoptimized/>}
