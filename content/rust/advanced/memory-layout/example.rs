use std::mem::{align_of, offset_of, size_of};

#[allow(dead_code)]
#[repr(C)]
struct Crossing {
    minutes: u16,
    seats: u8,
    fare: u64,
    open: bool,
}

fn main() {
    println!("size {}, align {}", size_of::<Crossing>(), align_of::<Crossing>());
    println!("minutes at {}", offset_of!(Crossing, minutes));
    println!("seats at {}", offset_of!(Crossing, seats));
    println!("fare at {}", offset_of!(Crossing, fare));
    println!("open at {}", offset_of!(Crossing, open));
}
