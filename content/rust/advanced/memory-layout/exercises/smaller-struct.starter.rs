use std::mem::size_of;

#[repr(C)]
struct Message {
    kind: u8,
    id: u64,
    flag: u8,
    count: u32,
}

fn main() {
    let m = Message { kind: 1, id: 2, flag: 3, count: 4 };
    println!("{} {} {} {}", m.kind, m.id, m.flag, m.count);
    println!("size {}", size_of::<Message>());
}
