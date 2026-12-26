use std::mem::size_of;

#[allow(dead_code)]
enum Direction {
    Out,
    Back,
}

#[allow(dead_code)]
enum Report {
    Quit,
    Delay(u32),
    Closed(u8),
}

fn main() {
    println!("Direction: {}", size_of::<Direction>());
    println!("Report: {}", size_of::<Report>());
}
