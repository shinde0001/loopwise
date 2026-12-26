use std::io;
use std::sync::atomic::{AtomicU32, Ordering};

static CHECKED: AtomicU32 = AtomicU32::new(0);

fn is_big(fare: u32) -> bool {
    CHECKED.fetch_add(1, Ordering::Relaxed);
    fare > 100
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut big = 0;
    for _ in 0..n {
        let fare: u32 = read_line().parse().unwrap();
        if is_big(fare) {
            big += 1;
        }
    }
    println!("checked {}, big {}", CHECKED.load(Ordering::Relaxed), big);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
