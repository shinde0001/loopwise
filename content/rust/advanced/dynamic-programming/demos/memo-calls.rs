fn fewest(amount: usize, bundles: &[usize], memory: &mut Vec<Option<u32>>, calls: &mut u64) -> u32 {
    *calls += 1;
    if amount == 0 {
        return 0;
    }
    if let Some(known) = memory[amount] {
        return known;
    }
    let mut best = u32::MAX;
    for &bundle in bundles {
        if bundle <= amount {
            let rest = fewest(amount - bundle, bundles, memory, calls);
            if rest + 1 < best {
                best = rest + 1;
            }
        }
    }
    memory[amount] = Some(best);
    best
}

fn main() {
    for amount in [10, 15, 20, 25] {
        let mut calls = 0;
        let mut memory = vec![None; amount + 1];
        let answer = fewest(amount, &[1, 5, 12], &mut memory, &mut calls);
        println!("{} passengers: {} bundles, {} calls", amount, answer, calls);
    }
}
