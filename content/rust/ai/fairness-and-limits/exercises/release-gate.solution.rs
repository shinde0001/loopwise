use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u32> = text.split_whitespace().map(|t| t.parse().unwrap()).collect();
    let mut too_few = numbers.is_empty();
    let mut best = 0.0_f32;
    let mut worst = 100.0_f32;
    for pair in numbers.chunks(2) {
        if pair[0] < 30 {
            too_few = true;
            continue;
        }
        let percent = 100.0 * pair[1] as f32 / pair[0] as f32;
        best = best.max(percent);
        worst = worst.min(percent);
    }
    if too_few {
        println!("collect more tickets");
    } else if worst < 95.0 {
        println!("stop: a group is below 95 percent");
    } else if best - worst > 3.0 {
        println!("stop: the gap is too large");
    } else {
        println!("release");
    }
}
