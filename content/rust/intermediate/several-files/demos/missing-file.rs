// file: main.rs
mod fares;
mod timetable;

fn main() {
    println!("{}", fares::adult());
}
// file: fares.rs
pub fn adult() -> u32 {
    450
}
