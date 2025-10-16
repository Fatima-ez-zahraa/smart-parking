package org.sid.Mail;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import javax.mail.MessagingException;
import javax.mail.internet.MimeMessage;

import org.sid.Users.Users;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.ui.freemarker.FreeMarkerTemplateUtils;
import freemarker.template.Configuration;
import freemarker.template.Template;
import freemarker.template.TemplateException;
import java.util.HashMap;
import java.util.Map;



@Service
public class MailService {

    @Autowired
    private JavaMailSender emailSender;

    @Autowired
    @Qualifier("emailConfigBean")
    private Configuration freemarkerConfig;
    public MailService(Configuration freemarkerConfig) {
        this.freemarkerConfig = freemarkerConfig;
    }

    public void signupMail(Users user) throws MessagingException, IOException, TemplateException {


        MimeMessage message = emailSender.createMimeMessage();
        MimeMessageHelper mimeMessageHelper = new MimeMessageHelper(message, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());
        Template template = freemarkerConfig.getTemplate("email.ftl");

        Map<String, Object> model = new HashMap<>();
        model.put("fullname", user.getFullname());
        model.put("email", user.getEmail());

        // Transformation du template en texte
        String html = FreeMarkerTemplateUtils.processTemplateIntoString(template, model);
        mimeMessageHelper.setTo(user.getEmail());
        mimeMessageHelper.setText(html, true);
        mimeMessageHelper.setSubject("Welcome " + user.getFullname());
        mimeMessageHelper.setFrom("virtusadummymail@gmail.com");
        emailSender.send(message);

    }
}