use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let words: Vec<&str> = text.split_whitespace().collect();
    let threshold: f32 = words[0].parse().unwrap();

    let mut automatic = 0;
    let mut wrong = 0;
    let mut person = 0;
    for slip in words[1..].chunks(3) {
        let p: f32 = slip[0].parse().unwrap();
        let predicted = slip[1];
        let label = slip[2];
        // Every slip is read by the machine for now. The threshold is not used yet.
        automatic += 1;
        if predicted != label {
            wrong += 1;
        }
        let _ = (p, threshold, &mut person);
    }
    println!("automatic {}, wrong {}, person {}", automatic, wrong, person);
}
