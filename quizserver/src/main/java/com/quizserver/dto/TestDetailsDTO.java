package com.quizserver.dto;

import lombok.Data;

import java.util.List;

@Data
public class TestDetailsDTO {

    private TestDTO testDto;

    private List<QuestionDTO> questions;
}
