const SHORT: u8 = 0;
const LONG: u8 = 1;

fn predict(x: u32, cut: u32) -> u8 {
    if x >= cut {
        LONG
    } else {
        SHORT
    }
}

fn main() {
    let cut = 12;
    for booked in [6, 8, 11, 12] {
        let answer = if predict(booked, cut) == LONG { "long" } else { "short" };
        println!("{} booked -> {}", booked, answer);
    }
}
