export type NameProps = {
  name: string;
  src: string;
  isWhiteVariant?: boolean;
  isPromotion?: boolean;
};
export type StatProps = {
  title: string;
  description: string;
};
export type CardProps = {
  title: string;
  description: string;
};
export type ServiceCardProps = {
  icon: string;
  number: number;
  title: string;
  href: string;
  description: string;
};
export type NewsCardProps = {
  title: string;
  description: string;
  date: string;
  image: string;
};
export type WhoCardProps = {
  title: string;
  description: string;
  icon: string;
  isOrange?: boolean;
};
export type WhyUsCardProps = {
  icon: string;
  title: string;
  description: string;
};
export type TeamCardProps = {
  name: string;
  image: string;
  position: string;
};
export type ProcessCardProps = {
  title: string;
  description: string;
  icon: string;
  isLast?: boolean;
};
export type SolutionCardProps = {
  title: string;
  description: string;
  icon: string;
};
import { StaticImageData } from "next/image";

export type RegionProps = {
  title: string;
  img: StaticImageData;
  imgMobile: StaticImageData;
};
export type ServiceDetailsProps = {
  name: string;
  title: string;
  description: string;
  img?: StaticImageData;
  withBG?: boolean;
  href?: string;
  isWhiteVariant?: boolean;
  nameColor?: string;
};
export type KeyOfferingProps = {
  description: string;
  title1: string;
  title2: string;
  title3: string;
  title4?: string;
  title5?: string;
  text1: string;
  text2: string;
  text3: string;
  text4?: string;
  text5?: string;
};
