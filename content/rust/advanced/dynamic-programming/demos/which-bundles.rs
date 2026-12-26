fn main() {
    let bundles = [1, 5, 12];
    let target = 15;
    let mut best: Vec<u32> = vec![0; target + 1];
    let mut used: Vec<usize> = vec![0; target + 1];
    for amount in 1..=target {
        best[amount] = u32::MAX;
        for &bundle in &bundles {
            if bundle <= amount && best[amount - bundle] + 1 < best[amount] {
                best[amount] = best[amount - bundle] + 1;
                used[amount] = bundle;
            }
        }
    }
    let mut parts = Vec::new();
    let mut left = target;
    while left > 0 {
        parts.push(used[left].to_string());
        left -= used[left];
    }
    println!("{} = {}", target, parts.join(" + "));
}
