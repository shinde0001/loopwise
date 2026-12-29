use std::collections::BTreeMap;

fn main() {
    let mut state: u64 = 1;
    let mut per_port: BTreeMap<u64, u32> = BTreeMap::new();
    let mut per_day: BTreeMap<u64, u32> = BTreeMap::new();
    for i in 0..109_500u64 {
        state = (state * 1103515245 + 12345) % 2147483648;
        *per_port.entry((state >> 16) % 5).or_insert(0) += 1;
        *per_day.entry(i / 30 + 1).or_insert(0) += 1;
    }
    println!("lines: 109500");
    println!("different ports: {}", per_port.len());
    println!("different days: {}", per_day.len());
}
