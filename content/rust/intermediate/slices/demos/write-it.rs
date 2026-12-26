fn average(minutes: &[u32]) -> u32 {
    if minutes.is_empty() {
        return 0;
    }
    let mut sum = 0;
    for m in minutes {
        sum += m;
    }
    sum / minutes.len() as u32
}

fn main() {
    let week = vec![5, 12, 0, 30, 8, 20, 3];
    println!("{}", average(&week));
    println!("{}", average(&week[..3]));
}
