use std::sync::atomic::{AtomicU32, Ordering};

static CHECKED: AtomicU32 = AtomicU32::new(0);

fn check(fare: u32) -> bool {
    CHECKED.fetch_add(1, Ordering::Relaxed);
    fare > 100
}

fn main() {
    check(50);
    check(150);
    check(300);
    println!("checked {}", CHECKED.load(Ordering::Relaxed));
}
