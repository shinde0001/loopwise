use std::mem::{offset_of, size_of};

#[allow(dead_code)]
#[repr(C)]
struct Ticket {
    class: u8,
    seat: u32,
    deck: u16,
}

fn main() {
    println!("the fields add up to {} bytes", 1 + 4 + 2);
    println!("size_of::<Ticket>() is {}", size_of::<Ticket>());
    println!("class starts at {}", offset_of!(Ticket, class));
    println!("seat starts at {}", offset_of!(Ticket, seat));
    println!("deck starts at {}", offset_of!(Ticket, deck));
}
