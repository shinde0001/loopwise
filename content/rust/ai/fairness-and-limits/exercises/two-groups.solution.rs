use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u32> = text.split_whitespace().map(|t| t.parse().unwrap()).collect();
    let mut tickets = [0; 2];
    let mut right = [0; 2];
    for pair in numbers.chunks(2) {
        tickets[pair[0] as usize] += 1;
        right[pair[0] as usize] += pair[1];
    }
    for g in 0..2 {
        if tickets[g] == 0 {
            println!("group {}: no tickets", g);
        } else {
            println!("group {}: {} of {}, {:.1} percent", g, right[g], tickets[g], 100.0 * right[g] as f32 / tickets[g] as f32);
        }
    }
}
