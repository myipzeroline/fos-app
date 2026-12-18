import Image from 'next/image';
import dimensions from '@/content/image-sizes.json';
import type {ComponentProps} from 'react';
type PhotoProps = Omit<ComponentProps<typeof Image>, 'width'|'height'|'src'> & {src:string};
export function Photo({src,sizes='(max-width: 760px) 100vw, 50vw',...props}:PhotoProps){
 const size=(dimensions as Record<string,{width:number;height:number}>)[src] || {width:1600,height:1000};
 return <Image src={src} width={size.width} height={size.height} sizes={sizes} {...props}/>;
}
