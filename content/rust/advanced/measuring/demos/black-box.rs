use std::hint::black_box;

fn main() {
    let list: Vec<u32> = (0..1000).collect();
    let mut found = 0;
    for i in 0..20u32 {
        if list.contains(&black_box(i * 100)) {
            found += 1;
        }
    }
    println!("found {}", found);
}
