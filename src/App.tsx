import { useState, useEffect } from "react";
import imgBlackTee from "@assets/WhatsApp_Image_2026-05-19_at_4.42.32_PM_1779206480628.jpeg";
import imgWhiteTee from "@assets/WhatsApp_Image_2026-05-19_at_4.42.32_PM_(1)_1779206499138.jpeg";
import imgLongSleeve from "@assets/WhatsApp_Image_2026-05-19_at_4.44.18_PM_1779206603277.jpeg";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

declare global {
  interface Window {
    PaystackPop: any;
  }
}

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

const products: Product[] = [
  {
    id: "p1",
    name: "Silent Motion Tee – Black",
    price: 25000,
    image: imgBlackTee,
  },