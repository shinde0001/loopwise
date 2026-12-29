// Gives Ok when the text is a model that this program can use.
fn problem_in(text: &str) -> Result<(), &'static str> {
    let mut words = text.split_whitespace();
    if words.next() != Some("queue-model") {
        return Err("this is not a model file");
    }
    let version: Option<u32> = words.next().and_then(|w| w.parse().ok());
    if version != Some(1) {
        return Err("wrong version");
    }
    if words.next() != Some("inputs") || words.next() != Some("1") {
        return Err("wrong size");
    }
    for _ in 0..2 {
        // The label ("weight", then "bias"), and the number after it.
        let label = words.next();
        let number: Option<f32> = words.next().and_then(|w| w.parse().ok());
        if label.is_none() || number.is_none() {
            return Err("numbers are missing");
        }
    }
    Ok(())
}

fn main() {
    let files = [
        "queue-model 1 inputs 1 weight 2 bias 6",
        "queue-model 2 inputs 1 weight 2 bias 6",
        "queue-model 1 inputs 25 weight 2 bias 6",
        "queue-model 1 inputs 1 weight 2",
        "Dear Halla, the model is attached.",
    ];
    for (i, file) in files.iter().enumerate() {
        match problem_in(file) {
            Ok(()) => println!("file {}: good", i + 1),
            Err(problem) => println!("file {}: {}", i + 1, problem),
        }
    }
}
