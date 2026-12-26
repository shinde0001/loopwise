// file: main.rs
mod fares;

fn main() {
    println!("{}", fares::adult());
}
// file: fares.rs
pub fn adult() -> u32 {
    450
}
// file: timetable.rs
This file is not even Rust, and nobody notices.
