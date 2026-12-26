fn main() {
    let mut seats = 120;
    let writer = &mut seats as *mut i32;
    let reader = writer as *const i32;
    // SAFETY: both pointers come from `seats`, which is alive, and no reference to it is in use.
    unsafe {
        *writer = 121;
        println!("read through the other pointer: {}", *reader);
    }
}
