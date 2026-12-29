const SHORT: u8 = 0;
const LONG: u8 = 1;

fn predict(x: u32, cut: u32) -> u8 {
    if x >= cut {
        LONG
    } else {
        SHORT
    }
}

fn mistakes(x: &[u32], y: &[u8], cut: u32) -> usize {
    x.iter()
        .zip(y)
        .filter(|(&booked, &label)| predict(booked, cut) != label)
        .count()
}

fn learn(x: &[u32], y: &[u8]) -> u32 {
    let mut best = 1;
    for cut in 2..=30 {
        if mistakes(x, y, cut) < mistakes(x, y, best) {
            best = cut;
        }
    }
    best
}

fn main() {
    let x = [4, 9, 6, 8, 12, 10, 14, 13];
    let y = [SHORT, SHORT, SHORT, SHORT, LONG, LONG, LONG, LONG];
    let by_hand = 12;
    let learned = learn(&x, &y);
    println!("by hand: cut {}, mistakes {}", by_hand, mistakes(&x, &y, by_hand));
    println!("learned: cut {}, mistakes {}", learned, mistakes(&x, &y, learned));
    println!("a new morning with 11 booked: {}", predict(11, learned));
}
