use std::ptr;

fn main() {
    let mut seats = 120;
    let read_only = &seats as *const i32;
    let writable = &mut seats as *mut i32;
    let nothing: *const i32 = ptr::null();

    println!("same address: {}", read_only == writable as *const i32);
    println!("null: {} {}", read_only.is_null(), nothing.is_null());
    println!("address is a multiple of 4: {}", (read_only as usize) % 4 == 0);
}
