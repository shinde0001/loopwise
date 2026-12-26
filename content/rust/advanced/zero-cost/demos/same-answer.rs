fn main() {
    let fares: Vec<u32> = (0..100).map(|i| (i * 37) % 500).collect();

    let mut by_loop = 0;
    for f in &fares {
        if *f > 100 {
            by_loop += f / 2;
        }
    }

    let by_chain: u32 = fares.iter().filter(|&&f| f > 100).map(|f| f / 2).sum();

    println!("loop {}, chain {}, equal: {}", by_loop, by_chain, by_loop == by_chain);
}
