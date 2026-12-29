use std::io::Read;

// Reads the table: the first two numbers are the number of outputs and inputs.
fn load(text: &str) -> Option<[[f32; 2]; 3]> {
    let mut words = text.split_whitespace();
    let outputs: usize = words.next()?.parse().ok()?;
    let inputs: usize = words.next()?.parse().ok()?;
    if outputs != 3 || inputs != 2 {
        return None;
    }
    let mut weights = [[0.0; 2]; 3];
    for k in 0..outputs {
        for i in 0..inputs {
            // A weight that is missing is not noticed yet.
            weights[k][i] = words.next().and_then(|w| w.parse().ok()).unwrap_or(0.0);
        }
    }
    Some(weights)
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    match load(&text) {
        Some(weights) => {
            let x = [1.0, 2.0];
            for k in 0..3 {
                let sum = weights[k][0] * x[0] + weights[k][1] * x[1];
                println!("output {}: {:.1}", k, sum);
            }
        }
        None => println!("refused"),
    }
}
