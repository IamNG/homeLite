import Image from "next/image";
import Link from "next/link";

export function Logo({light=false}:{light?:boolean}) {
  return <Link className={`logo ${light?"logo-light":""}`} href="/" aria-label="Homelite home"><Image src="/brand/homelite-torch-logo.png" alt="Homelite Torch" width={790} height={250} priority={!light}/></Link>;
}
