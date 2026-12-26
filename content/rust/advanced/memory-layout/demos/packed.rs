use std::mem::{align_of, size_of};

#[repr(C, packed)]
struct Packed {
    class: u8,
    seat: u32,
    deck: u16,
}

fn main() {
    let t = Packed { class: 2, seat: 4711, deck: 3 };
    println!("size {} align {}", size_of::<Packed>(), align_of::<Packed>());
    let seat = t.seat;
    println!("{} {} {}", t.class, seat, { t.deck });
}
