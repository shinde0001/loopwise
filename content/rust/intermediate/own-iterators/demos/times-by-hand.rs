fn main() {
    let mut times = Vec::new();
    let mut at = 480;
    while at <= 600 {
        times.push(at);
        at += 45;
    }
    println!("{:?}", times);
    let late: Vec<u32> = times.iter().copied().filter(|t| *t > 540).collect();
    println!("{:?}", late);
}
