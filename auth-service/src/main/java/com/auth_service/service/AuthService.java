package com.auth_service.service;

import com.auth_service.dto.AuthResponse;
import com.auth_service.dto.EmployeeDto;
import com.auth_service.dto.LoginRequest;
import com.auth_service.dto.RegisterRequest;
import com.auth_service.exception.BadRequestException;
import com.auth_service.exception.ResourceNotFoundException;
import com.auth_service.model.Employee;
import com.auth_service.repository.EmployeeRepository;
import com.auth_service.security.JwtHelper;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtHelper jwtHelper;

    public AuthService(EmployeeRepository employeeRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtHelper jwtHelper) {
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtHelper = jwtHelper;
    }

    @Transactional
    public EmployeeDto register(RegisterRequest request) {
        if (employeeRepository.existsByEmail(request.email())) {
            throw new BadRequestException("Email is already registered!");
        }

        Employee employee = Employee.builder()
                .name(request.name())
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .department(request.department())
                .role(request.role().toUpperCase().startsWith("ROLE_") ? request.role().toUpperCase() : "ROLE_" + request.role().toUpperCase())
                .build();

        Employee savedEmployee = employeeRepository.save(employee);
        return mapToDto(savedEmployee);
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        Employee employee = employeeRepository.findByEmail(request.email())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with email: " + request.email()));

        String token = jwtHelper.generateToken(employee.getEmail(), employee.getEmployeeId(), employee.getRole());

        return new AuthResponse(
                token,
                employee.getEmployeeId(),
                employee.getName(),
                employee.getEmail(),
                employee.getRole()
        );
    }

    public EmployeeDto getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        return mapToDto(employee);
    }

    public EmployeeDto getEmployeeByEmail(String email) {
        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with email: " + email));
        return mapToDto(employee);
    }

    private EmployeeDto mapToDto(Employee employee) {
        return new EmployeeDto(
                employee.getEmployeeId(),
                employee.getName(),
                employee.getEmail(),
                employee.getDepartment(),
                employee.getRole()
        );
    }
}
