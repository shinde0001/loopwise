static mut CHECKED: u32 = 0;

fn check(fare: u32) -> bool {
    unsafe {
        CHECKED += 1;
    }
    fare > 100
}

fn main() {
    check(50);
    check(150);
    check(300);
    let total = unsafe { CHECKED };
    println!("checked {}", total);
}
