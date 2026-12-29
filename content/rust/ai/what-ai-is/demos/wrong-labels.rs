fn mistakes(x: &[u32], y: &[u8], cut: u32) -> usize {
    x.iter()
        .zip(y)
        .filter(|(&booked, &label)| u8::from(booked >= cut) != label)
        .count()
}

fn main() {
    let x = [4, 9, 6, 8, 12, 10, 14, 13];
    let y = [0, 1, 1, 0, 1, 1, 1, 1];
    let mut best = 1;
    for cut in 2..=30 {
        if mistakes(&x, &y, cut) < mistakes(&x, &y, best) {
            best = cut;
        }
    }
    println!("learned: cut {}, mistakes {}", best, mistakes(&x, &y, best));
    println!("a morning with 9 booked, in truth short: {}", u8::from(9 >= best));
}
