fn slow(n: u32, calls: &mut u32) -> u64 {
    *calls += 1;
    if n < 2 {
        return n as u64;
    }
    slow(n - 1, calls) + slow(n - 2, calls)
}

fn quick(n: usize, memory: &mut Vec<Option<u64>>, calls: &mut u32) -> u64 {
    *calls += 1;
    if n < 2 {
        return n as u64;
    }
    if let Some(known) = memory[n] {
        return known;
    }
    let answer = quick(n - 1, memory, calls) + quick(n - 2, memory, calls);
    memory[n] = Some(answer);
    answer
}

fn main() {
    let mut slow_calls = 0;
    let mut quick_calls = 0;
    let a = slow(20, &mut slow_calls);
    let b = quick(20, &mut vec![None; 21], &mut quick_calls);
    println!("number {} = {}: {} calls without memory", 20, a, slow_calls);
    println!("number {} = {}: {} calls with memory", 20, b, quick_calls);
}
