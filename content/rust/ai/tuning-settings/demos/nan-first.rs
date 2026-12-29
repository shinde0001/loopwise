fn best_place(v: &[f32]) -> usize {
    let mut best = 0;
    for i in 1..v.len() {
        if v[i] < v[best] {
            best = i;
        }
    }
    best
}

fn main() {
    let losses = [f32::NAN, 0.40, 0.07];
    println!("chosen: number {}", best_place(&losses));
    println!("0.07 < NAN is {}", losses[2] < losses[0]);
}
