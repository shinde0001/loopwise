fn mistakes(x: &[u32], y: &[u8], cut: u32) -> usize {
    x.iter()
        .zip(y)
        .filter(|(&booked, &label)| u8::from(booked >= cut) != label)
        .count()
}

fn main() {
    let x = [4, 9, 6, 8, 12, 10, 14, 13];
    let y = [0, 0, 0, 0, 1, 1, 1, 1];
    let mut best = 7;
    let mut fewest = mistakes(&x, &y, best);
    for cut in 7..=12 {
        let wrong = mistakes(&x, &y, cut);
        println!("cut {}: {} wrong", cut, wrong);
        if wrong < fewest {
            fewest = wrong;
            best = cut;
        }
    }
    println!("learned: cut {}", best);
}
