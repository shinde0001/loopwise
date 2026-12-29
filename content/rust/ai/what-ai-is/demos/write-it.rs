fn mistakes(x: &[u32], y: &[u8], cut: u32) -> usize {
    x.iter()
        .zip(y)
        .filter(|(&booked, &label)| u8::from(booked >= cut) != label)
        .count()
}

fn main() {
    let x = [4, 9, 6, 8, 12, 10, 14, 13];
    let y = [0, 0, 0, 0, 1, 1, 1, 1];
    for cut in 3..=16 {
        let wrong = mistakes(&x, &y, cut);
        println!("cut {:2} {}", cut, "#".repeat(wrong));
    }
}
