/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AVAILABLE_SIZES } from "@/constants/data";
import { Plus, Trash2 } from "lucide-react";
import { Control, useController } from "react-hook-form";

type Props = {
  name: string;
  control: Control<any>;
  label?: string;
  placeholder?: string;
  addBtnText?: string;
};

const SizesSelectOptions = ({
  name,
  control,
  label,
  placeholder = "Select size...",
  addBtnText = "Add Size",
}: Props) => {
  const {
    field: { value = [], onChange },
  } = useController({
    name,
    control,
  });

  const addOption = () => {
    // خلي المسميات هنا مطابقة للـ Prisma Schema (size وليس label)
    onChange([...value, { size: "", sizeLabel: "", price: 0, stock: 0 }]);
  };

  const removeOption = (indexToRemove: number) => {
    onChange(value.filter((_: any, index: number) => index !== indexToRemove));
  };

  const handleUpdate = (index: number, field: string, newValue: any) => {
    const updated = [...value];
    if (field === "size") {
      const sizeInfo = AVAILABLE_SIZES.find((s) => s.value === newValue);
      updated[index].size = newValue;
      updated[index].volume = sizeInfo?.vol || 0;
    } else {
      updated[index][field] =
        field === "price" || field === "stock" ? Number(newValue) : newValue;
    }
    onChange(updated);
  };

  const getAvailableOptions = (currentIndex: number) => {
    return AVAILABLE_SIZES.filter(
      (size) =>
        !value.some(
          (v: any, idx: number) =>
            v.size === size.value && idx !== currentIndex,
        ),
    );
  };

  return (
    <div className="space-y-4 border p-4 rounded-xl bg-secondary/5 border-dashed border-primary/30">
      {label && (
        <Label className="text-lg font-bold text-primary">{label}</Label>
      )}

      {value.length > 0 && (
        <ul className="space-y-3">
          {value.map((item: any, index: number) => {
            return (
              <li
                key={index}
                className="flex gap-3 items-end animate-in fade-in slide-in-from-top-1"
              >
                {/* 1. اختيار الحجم التقني (الـ Enum) */}
                <div className="flex-1 space-y-1">
                  <Label className="text-xs">Size Value</Label>
                  <Select
                    value={item.size}
                    onValueChange={(val) => handleUpdate(index, "size", val)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {getAvailableOptions(index).map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* 2. حقل اسم الحجم المخصص (الذي سيظهر للعميل) */}
                <div className="w-40 space-y-1">
                  <Label className="text-xs">Size Name</Label>
                  <Input
                    type="text"
                    placeholder="size label"
                    value={item.sizeLabel || ""}
                    onChange={(e) =>
                      handleUpdate(index, "sizeLabel", e.target.value)
                    } // تحديث الـ label
                    className="h-10"
                  />
                </div>

                {/* حقل السعر */}
                <div className="w-24 space-y-1">
                  <Label className="text-xs">Price</Label>
                  <Input
                    type="number"
                    value={item.price || ""}
                    placeholder="0"
                    onChange={(e) =>
                      handleUpdate(index, "price", e.target.value)
                    }
                    className="h-10"
                  />
                </div>

                {/* حقل المخزون */}
                <div className="w-24 space-y-1">
                  <Label className="text-xs">Stock</Label>
                  <Input
                    type="number"
                    value={item.stock || ""}
                    placeholder="0"
                    onChange={(e) =>
                      handleUpdate(index, "stock", e.target.value)
                    }
                    className="h-10"
                  />
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10 mb-0.5"
                  onClick={() => removeOption(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            );
          })}
        </ul>
      )}

      {value.length < AVAILABLE_SIZES.length && (
        <Button
          type="button"
          variant="outline"
          className="w-full border-dashed border-primary text-primary hover:bg-primary/5"
          onClick={addOption}
        >
          <Plus className="mr-2 h-4 w-4" />
          {addBtnText}
        </Button>
      )}
    </div>
  );
};

export default SizesSelectOptions;
