use std::io;

fn slow(n: usize, calls: &mut u32) -> u64 {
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
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let n: usize = line.trim().parse().unwrap();
    let mut slow_calls = 0;
    let mut quick_calls = 0;
    let a = slow(n, &mut slow_calls);
    let b = quick(n, &mut vec![None; n + 1], &mut quick_calls);
    println!("Number {} is {}", n, a);
    println!("Without memory: {} calls", slow_calls);
    println!("With memory: {} calls", quick_calls);
    assert_eq!(a, b);
}
