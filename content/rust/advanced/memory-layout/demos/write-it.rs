use std::mem::{offset_of, size_of};

#[allow(dead_code)]
#[repr(C)]
struct Crossing {
    fare: u64,
    minutes: u16,
    seats: u8,
    open: bool,
}

fn main() {
    println!("size {}", size_of::<Crossing>());
    println!("fare at {}", offset_of!(Crossing, fare));
    println!("minutes at {}", offset_of!(Crossing, minutes));
    println!("seats at {}", offset_of!(Crossing, seats));
    println!("open at {}", offset_of!(Crossing, open));
}
