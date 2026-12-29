use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u32> = text.split_whitespace().map(|t| t.parse().unwrap()).collect();
    let mut weakest = 0;
    let mut lowest = 101.0_f32;
    for (i, pair) in numbers.chunks(2).enumerate() {
        let group = i + 1;
        if pair[0] < 30 {
            println!("group {}: only {} tickets, too few to say", group, pair[0]);
            continue;
        }
        let percent = 100.0 * pair[1] as f32 / pair[0] as f32;
        if percent < lowest {
            lowest = percent;
            weakest = group;
        }
    }
    if weakest == 0 {
        println!("no result");
    } else {
        println!("weakest: group {} with {:.1} percent", weakest, lowest);
    }
}
